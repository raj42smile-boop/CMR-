import localforage from 'localforage';
import { v4 as uuidv4 } from 'uuid';

localforage.config({
  name: 'omr-mock-test-app',
  storeName: 'omr_store'
});

export const saveTest = async (testData) => {
  try {
    const id = uuidv4();
    const newTest = {
      ...testData,
      id,
      createdAt: new Date().toISOString()
    };
    const existingTests = await localforage.getItem('tests') || [];
    await localforage.setItem('tests', [...existingTests, newTest]);
    return newTest;
  } catch (error) {
    console.error('Error saving test', error);
    throw error;
  }
};

export const getTests = async () => {
  try {
    return await localforage.getItem('tests') || [];
  } catch (error) {
    console.error('Error getting tests', error);
    return [];
  }
};

export const getTestById = async (id) => {
  try {
    const tests = await getTests();
    return tests.find(t => t.id === id);
  } catch (error) {
    console.error('Error getting test by id', error);
    return null;
  }
};

export const saveAttempt = async (testId, answers) => {
  try {
    const attemptId = uuidv4();
    const newAttempt = {
      id: attemptId,
      testId,
      answers, // { questionNumber: 'A', ... }
      timestamp: new Date().toISOString()
    };
    const attempts = await localforage.getItem('attempts') || [];
    await localforage.setItem('attempts', [...attempts, newAttempt]);
    return newAttempt;
  } catch (error) {
    console.error('Error saving attempt', error);
    throw error;
  }
};

export const getAttemptsByTestId = async (testId) => {
  try {
    const attempts = await localforage.getItem('attempts') || [];
    return attempts.filter(a => a.testId === testId).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  } catch (error) {
    console.error('Error getting attempts', error);
    return [];
  }
};

export const saveAnswerKey = async (testId, answers) => {
  try {
    const answerKeys = await localforage.getItem('answerKeys') || {};
    answerKeys[testId] = answers;
    await localforage.setItem('answerKeys', answerKeys);
    return answerKeys[testId];
  } catch (error) {
    console.error('Error saving answer key', error);
    throw error;
  }
};

export const getAnswerKey = async (testId) => {
  try {
    const answerKeys = await localforage.getItem('answerKeys') || {};
    return answerKeys[testId] || null;
  } catch (error) {
    console.error('Error getting answer key', error);
    return null;
  }
};
