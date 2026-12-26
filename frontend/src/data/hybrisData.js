export const HYBRIS_DATA = {
    root: {
        id: 'h-root',
        title: 'SAP Commerce Cloud',
        subtitle: 'Hybris 2211 Baseline',
        category: 'Root Platform',
        accent: '#0A6ED1',
        docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD',
        fresher: {
          analogy: 'Think of SAP Commerce Cloud like a giant digital shopping mall engine. Instead of building electricity, security, cash registers, and storefronts from scratch, it gives you the entire mall ready to customize.',
          summary: 'Enterprise e-commerce platform used by B2C and B2B brands to manage catalogs, search, carts, promotions, orders, and cloud deployments.',
          quiz: { q: 'What is the primary purpose of SAP Commerce Cloud?', options: ['Only designing logos', 'Running complete enterprise B2C/B2B e-commerce stores', 'Video editing'], answer: 1, explanation: 'Correct! It powers end-to-end e-commerce operations.' }
        },
        intermediate: { summary: 'Built on Java & Spring inside a modular extension architecture separating persistence (items.xml / FlexibleSearch), business logic (ServiceLayer), APIs (OCC), and headless storefronts (Spartacus).' },
        senior: { summary: '2211 runs cloud-natively on CCv2 (Azure Kubernetes) with tenant isolation, region caching, Jalo-free ServiceLayer design, and headless OCC separation.' },
        versionNote: '2211 is the primary CCv2 cloud-only baseline.'
      },
      branches: [
        {
          id: 'h-b-core', title: 'Core Architecture', subtitle: 'Platform & Extensions', accent: '#38BDF8',
          docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD',
          children: [
            { id: 'h-ext', title: 'Extension System', subtitle: 'localextensions.xml', fresher: { analogy: 'Extensions are like LEGO bricks—each does one job (payments, search, checkout) and snaps together in localextensions.xml.', summary: 'Self-contained modules containing code, config, and data. Declared in manifest.json in CCv2 2211.' }, intermediate: { summary: 'Declare dependencies in extensioninfo.xml using <requires-extension>. Keep core, facades, and backoffice cleanly separated.' }, senior: { summary: 'Audit dependency graphs to avoid circular references and prune deprecated AddOns to speed up CCv2 builds.' }, code: { label: 'extensioninfo.xml', content: `<extension name="customcore">\n  <requires-extension name="commercefacades"/>\n</extension>` }, versionNote: '2211 declares active extensions via manifest.json.' },
            { id: 'h-spring', title: 'Platform & Spring Context', subtitle: 'Beans & Aliases', fresher: { analogy: 'Spring is like a universal toolbelt that hands every class the helper tools it needs automatically.', summary: 'Every extension has a *-spring.xml file that wires Java classes (services, DAOs, facades) together.' }, intermediate: { summary: 'Override OOTB beans safely using <alias name="customService" alias="defaultService"/>.' }, senior: { summary: 'Global vs web application contexts isolate storefront/OCC controllers from shared core beans.' } },
            { id: 'h-service', title: 'Hybris ServiceLayer', subtitle: 'ModelService & Facades', fresher: { analogy: 'ServiceLayer is a modern digital kiosk replacing the old paper-slip Jalo layer.', summary: 'Modern Java layer using ModelService, Services, DAOs, and Facades to run business logic cleanly.' }, intermediate: { summary: 'Layering: Controller -> Facade (Converters/Populators) -> Service -> DAO.' }, senior: { summary: 'Eliminate legacy Jalo dependencies for Jalo-free execution readiness and lower memory footprint.' }, code: { label: 'ServiceLayer Example', content: `plan.setActive(Boolean.TRUE);\nmodelService.save(plan);` }, versionNote: 'Jalo is deprecated in 2211; use ServiceLayer exclusively.' },
            { id: 'h-bo', title: 'Backoffice / HAC', subtitle: 'Admin & Diagnostics', fresher: { analogy: 'Backoffice is the store manager\'s office; HAC is the mechanic\'s garage for inspecting the engine.', summary: 'Backoffice lets business users edit products and orders. HAC (Hybris Admin Console) lets developers run FlexibleSearch, ImpEx, and monitor caches.' }, intermediate: { summary: 'Extend Backoffice UI via *-backoffice-config.xml using CockpitNG widgets.' }, senior: { summary: 'Isolate Backoffice on its own CCv2 pod aspect so heavy admin queries never impact storefront latency.' } }
          ]
        },
        {
          id: 'h-b-data', title: 'Data & Persistence', subtitle: 'Types, ImpEx & Search', accent: '#10B981',
          docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD',
          children: [
            { id: 'h-items', title: 'Type System & items.xml', subtitle: 'Deployment & Typecodes', fresher: { analogy: 'items.xml is a menu template defining what a product looks like before you save real products.', summary: 'Defines item types, attributes, relations, and database tables. Builds generate Java *Model classes.' }, intermediate: { summary: 'Assign unique deployment tables and typecodes >= 10000 for new root itemtypes.' }, senior: { summary: 'Prevent GenericItem table bloat and design composite indexes for high-cardinality queries.' }, code: { label: 'items.xml', content: `<itemtype code="WarrantyPlan" autocreate="true" generate="true">\n  <deployment table="WarrantyPlans" typecode="12050"/>\n</itemtype>` } },
            { id: 'h-impex', title: 'ImpEx', subtitle: 'CSV Import / Export', fresher: { analogy: 'Like an Excel spreadsheet that loads or updates products and prices in bulk.', summary: 'Supports INSERT, UPDATE, INSERT_UPDATE, and REMOVE operations with macros and unique modifiers.' }, intermediate: { summary: 'Use [batchmode=true], macros ($catalogVersion), and Azure Blob Hot Folders in CCv2.' }, senior: { summary: 'Tune ImpEx worker threads against DB connection pools to avoid pod memory pressure.' }, code: { label: 'products.impex', content: `INSERT_UPDATE Product; code[unique=true]; name[lang=en]\n;SKU-1001;Classic Running Shoe` } },
            { id: 'h-flex', title: 'FlexibleSearch', subtitle: 'Query Language', fresher: { analogy: 'Asking the database librarian in a SQL-like language using curly braces {Product}.', summary: 'Queries SAP Commerce item types and attributes rather than raw database tables.' }, intermediate: { summary: 'Always parameterize queries (?code) to prevent injection and maximize query cache hits.' }, senior: { summary: 'Inspect generated SQL in HAC and verify catalog version / approval status restrictions.' }, code: { label: 'FlexibleSearch', content: `SELECT {pk} FROM {Product} WHERE {code}=?code` } },
            { id: 'h-cat', title: 'Catalogs & Staged/Online Sync', subtitle: 'Draft vs Live', fresher: { analogy: 'Staged is the back room; Online is the front window shoppers see. Sync moves items to live.', summary: 'Separates draft edits (Staged) from published storefront content (Online) for both Product and Content catalogs.' }, intermediate: { summary: 'Use CatalogVersionSyncJob for scheduled full or partial syncs.' }, senior: { summary: 'Exclude volatile attributes from sync jobs to reduce lock contention on large catalogs.' } }
          ]
        },
        {
          id: 'h-b-ux', title: 'Storefront & UX', subtitle: 'Headless, APIs & CMS', accent: '#A855F7',
          docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_COMPOSABLE_STOREFRONT',
          children: [
            { id: 'h-spartacus', title: 'Spartacus / Composable Storefront', subtitle: 'Angular Headless UI', fresher: { analogy: 'A modern decoupled storefront app that talks to the backend via clean APIs.', summary: 'Angular-based composable storefront replacing legacy server-side JSP Accelerators.' }, intermediate: { summary: 'Extend via Angular DI, Outlets, and CMS component mapping for seamless upgrades.' }, senior: { summary: 'Independent scaling of SSR storefront pods vs API pods with library-driven upgrades.' }, versionNote: 'Official storefront standard in 2211.' },
            { id: 'h-occ', title: 'OCC REST APIs', subtitle: 'Omni Commerce Connect', fresher: { analogy: 'The waiter carrying JSON orders between your browser/app and SAP Commerce.', summary: 'Exposes products, cart, checkout, and account endpoints as OAuth2-secured REST APIs.' }, intermediate: { summary: 'Control response payloads with fields=BASIC|DEFAULT|FULL mapped via FieldSetLevelMapping.' }, senior: { summary: 'Keep OCC stateless for horizontal pod autoscaling in CCv2.' }, code: { label: 'OCC v2', content: `GET /occ/v2/apparel-uk/products/search?query=shoes&fields=FULL` } },
            { id: 'h-cms', title: 'SmartEdit & CMS', subtitle: 'Pages, Slots & Components', fresher: { analogy: 'Pages are bookshelves, Slots are cubbies, and Components (banners) sit inside.', summary: 'Visual editing UI in SmartEdit letting marketers manage banners, pages, and personalization restrictions.' }, intermediate: { summary: 'Use CMS Restrictions (Time, UserGroup) and sync ContentCatalog Staged -> Online.' }, senior: { summary: 'Balance CMS caching TTLs with personalized restriction rules.' } }
          ]
        },
        {
          id: 'h-b-comm', title: 'Commerce & Search', subtitle: 'Cart, Solr & Promos', accent: '#F59E0B',
          docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD',
          children: [
            { id: 'h-cart', title: 'Cart & Checkout Pipeline', subtitle: 'CalculationService & OMS', fresher: { analogy: 'Cart is your basket, checkout is paying, OMS packs and ships the box.', summary: 'Manages add-to-cart, taxes/totals calculation, payment capture, and order conversion.' }, intermediate: { summary: 'Extend CommerceAddToCartMethodHook and trigger order-process upon order placement.' }, senior: { summary: 'Minimize recalculations per request and handle optimistic locking during peak checkout.' } },
            { id: 'h-solr', title: 'Solr Search & Indexing', subtitle: 'Facets & ValueProviders', fresher: { analogy: 'An index at the back of an encyclopedia so shoppers jump straight to matching products.', summary: 'Powers fast search, autocomplete, sorting, and sidebar filter facets (Brand, Size, Price).' }, intermediate: { summary: 'Create custom FieldValueProvider beans and schedule FULL/UPDATE indexer cronjobs.' }, senior: { summary: 'Managed SolrCloud in CCv2; monitor sharding, replica health, and query latency.' } },
            { id: 'h-promos', title: 'Promotions & Drools Engine', subtitle: 'Rules & Coupons', fresher: { analogy: 'Automated store signs like "Buy 1 Get 1 Free" or "10% off orders over $100".', summary: 'Compiles PromotionSourceRule conditions and actions into Drools rule modules.' }, intermediate: { summary: 'Configure priorities, rule groups, and single/multi-code coupons carefully.' }, senior: { summary: 'Batch rule publishing to avoid KieModule recompilation CPU spikes across API pods.' } }
          ]
        },
        {
          id: 'h-b-cloud', title: 'Automation & Cloud', subtitle: 'Jobs, Workflows & CCv2', accent: '#EC4899',
          docUrl: 'https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD',
          children: [
            { id: 'h-cron', title: 'CronJobs & Task Engine', subtitle: 'Background Jobs', fresher: { analogy: 'A scheduled alarm clock that wakes up SAP Commerce to run background chores.', summary: 'Runs scheduled jobs (stock updates, emails, indexing) without slowing shoppers.' }, intermediate: { summary: 'Extend AbstractJobPerformable, register a ServicelayerJob, and attach a Trigger.' }, senior: { summary: 'Route heavy jobs to backgroundProcessing pod aspect and use TaskEngine for one-off async events.' } },
            { id: 'h-bpm', title: 'Business Process Engine', subtitle: 'Action & Wait Nodes', fresher: { analogy: 'A board-game flowchart: Check Payment -> Wait for Warehouse -> Ship -> Email.', summary: 'XML-defined multi-step workflows with automatic retries and event-driven wait states.' }, intermediate: { summary: 'Extend AbstractSimpleDecisionAction and trigger events to wake <wait> nodes.' }, senior: { summary: 'Ensure every action node is idempotent so automatic retries never duplicate side effects.' } },
            { id: 'h-ccv2', title: 'CCv2 Cloud Deployment', subtitle: 'manifest.json & ZDD', fresher: { analogy: 'SAP runs the servers in the cloud; you push code and deploy from Cloud Portal.', summary: 'Manages builds, environments (Dev/Stage/Prod), scaling, and zero-downtime deployments.' }, intermediate: { summary: 'Configure aspects (api, backoffice, backgroundProcessing) in manifest.json.' }, senior: { summary: 'Keep schema updates backward-compatible for safe Zero-Downtime Deployments (ZDD).' } }
          ]
        }
      ]
    };