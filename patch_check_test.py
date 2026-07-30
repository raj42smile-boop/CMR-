import re

with open('src/pages/CheckTest.jsx', 'r') as f:
    content = f.read()

# Make answer key editable by adding a button when viewing the test result
# Let's add an "Edit Key" button next to the score or back button
edit_btn_html = """          <div>
            <h2 className="text-xl font-bold text-gray-800">Result: {test.name}</h2>
            <div className="flex items-center gap-4 mt-1">
              <p className="text-sm text-gray-500">Checking your latest attempt</p>
              <button
                onClick={() => setIsEnteringKey(true)}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium underline"
              >
                Edit Answer Key
              </button>
            </div>
          </div>"""

content = content.replace("""          <div>
            <h2 className="text-xl font-bold text-gray-800">Result: {test.name}</h2>
            <p className="text-sm text-gray-500">Checking your latest attempt</p>
          </div>""", edit_btn_html)

# Add support for pre-filling the tempKey when editing an existing key
effect_hook_change = """      const key = await getAnswerKey(id);
      if (key) {
        setLocalAnswerKey(key);
        setTempKey(key); // pre-fill for editing
      } else {
        setIsEnteringKey(true);
      }"""

content = content.replace("""      const key = await getAnswerKey(id);
      if (key) {
        setLocalAnswerKey(key);
      } else {
        setIsEnteringKey(true);
      }""", effect_hook_change)


with open('src/pages/CheckTest.jsx', 'w') as f:
    f.write(content)
