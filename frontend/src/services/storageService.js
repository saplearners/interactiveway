
const STORAGE_KEY = "interactiveway_progress";

const DEFAULT_PROGRESS = {
  masteredTopics: [],
  selectedTrack: "HYBRIS",
  experienceLevel: "FRESHER",
  quizScores: {},
  lastVisited: null,
};

// Get saved progress
export const getProgress = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return { ...DEFAULT_PROGRESS };
    }

    return {
      ...DEFAULT_PROGRESS,
      ...JSON.parse(savedData),
    };
  } catch (error) {
    console.error("Error reading learning progress:", error);
    return { ...DEFAULT_PROGRESS };
  }
};

// Save progress
export const saveProgress = (progress) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...progress,
        lastVisited: new Date().toISOString(),
      })
    );
  } catch (error) {
    console.error("Error saving learning progress:", error);
  }
};

// Mark a topic as mastered
export const markMastered = (topicId) => {
  const progress = getProgress();

  if (!progress.masteredTopics.includes(topicId)) {
    progress.masteredTopics.push(topicId);
  }

  saveProgress(progress);
  return progress;
};

// Remove a mastered topic
export const unmarkMastered = (topicId) => {
  const progress = getProgress();

  progress.masteredTopics = progress.masteredTopics.filter(
    (id) => id !== topicId
  );

  saveProgress(progress);
  return progress;
};

// Update selected learning track
export const updateTrack = (track) => {
  const progress = getProgress();
  progress.selectedTrack = track;
  saveProgress(progress);
  return progress;
};

// Update experience level
export const updateExperienceLevel = (level) => {
  const progress = getProgress();
  progress.experienceLevel = level;
  saveProgress(progress);
  return progress;
};

// Save quiz score
export const saveQuizScore = (quizId, score) => {
  const progress = getProgress();

  progress.quizScores[quizId] = {
    score,
    attemptedAt: new Date().toISOString(),
  };

  saveProgress(progress);
  return progress;
};

// Reset all learning progress
export const resetProgress = () => {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_PROGRESS };
};

// Export progress as JSON backup
export const exportProgress = () => {
  const progress = getProgress();

  return JSON.stringify(progress, null, 2);
};

// Import progress from JSON backup
export const importProgress = (jsonData) => {
  try {
    const importedData = JSON.parse(jsonData);

    if (
      !Array.isArray(importedData.masteredTopics) ||
      typeof importedData.quizScores !== "object" ||
      importedData.quizScores === null
    ) {
      throw new Error("Invalid progress backup format");
    }

    const progress = {
      ...DEFAULT_PROGRESS,
      ...importedData,
    };

    saveProgress(progress);
    return progress;
  } catch (error) {
    console.error("Unable to import progress:", error);
    throw new Error("Invalid progress backup file");
  }
};
