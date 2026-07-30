import localforage from 'localforage';

const TESTS_STORE_KEY = 'omr_tests';

export const saveTest = async (testData) => {
  try {
    const tests = (await localforage.getItem(TESTS_STORE_KEY)) || [];
    const existingIndex = tests.findIndex(t => t.id === testData.id);

    if (existingIndex >= 0) {
      tests[existingIndex] = testData;
    } else {
      tests.unshift({ ...testData, createdAt: new Date().toISOString() });
    }

    await localforage.setItem(TESTS_STORE_KEY, tests);
    return testData;
  } catch (error) {
    console.error('Error saving test', error);
    throw error;
  }
};

export const getTests = async () => {
  try {
    const tests = (await localforage.getItem(TESTS_STORE_KEY)) || [];
    return tests;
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

export const deleteTest = async (id) => {
  try {
    let tests = await getTests();
    tests = tests.filter(t => t.id !== id);
    await localforage.setItem(TESTS_STORE_KEY, tests);
  } catch (error) {
    console.error('Error deleting test', error);
    throw error;
  }
};
