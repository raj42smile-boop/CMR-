import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTests, getAttemptsByTestId } from '../store/db';
import { format } from 'date-fns';
import { PlusCircle, FileText, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const [tests, setTests] = useState([]);
  const [attemptsInfo, setAttemptsInfo] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const allTests = await getTests();
      setTests(allTests);

      const info = {};
      for (const test of allTests) {
        const attempts = await getAttemptsByTestId(test.id);
        info[test.id] = attempts.length;
      }
      setAttemptsInfo(info);
      setLoading(false);
    }
    loadData();
  }, []);

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Your Mock Tests</h2>
        <Link
          to="/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
        >
          <PlusCircle size={20} />
          Create New Test
        </Link>
      </div>

      {tests.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-lg border border-gray-200 border-dashed">
          <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No tests found</h3>
          <p className="mt-1 text-gray-500">Get started by creating a new OMR mock test.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test) => (
            <div key={test.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col h-full">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 truncate" title={test.name}>
                {test.name}
              </h3>
              <div className="text-sm text-gray-500 mb-4 flex-grow space-y-1">
                <p>Questions: {test.questionsCount}</p>
                <p>Created: {format(new Date(test.createdAt), 'MMM d, yyyy')}</p>
                <p>Attempts: {attemptsInfo[test.id] || 0}</p>
              </div>
              <div className="flex gap-3 mt-auto">
                <Link
                  to={`/test/${test.id}`}
                  className="flex-1 text-center bg-blue-50 text-blue-700 py-2 rounded-md font-medium hover:bg-blue-100 transition-colors"
                >
                  Take Test
                </Link>
                <Link
                  to={`/check/${test.id}`}
                  className="flex-1 text-center bg-green-50 text-green-700 py-2 rounded-md font-medium hover:bg-green-100 transition-colors flex items-center justify-center gap-1"
                >
                  <CheckCircle size={16} /> Check
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
