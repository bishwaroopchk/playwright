const fs = require('fs');
const path = require('path');

function readJson(relPath){
    const jsonPath = path.resolve(__dirname, relPath);
    const raw = fs.readFileSync(jsonPath, 'utf-8');
    return json.parse(raw);
}

const labelsData = readJson('./testData/labels.json');
const userData = readJson('./testData/userCredentials.json');

module.exports = {
    labelsData,
    userData,
};