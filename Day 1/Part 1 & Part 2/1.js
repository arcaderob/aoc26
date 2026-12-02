const { readFileSync } = require('fs');

const data = readFileSync('./input.txt', 'utf-8');
const lines = data.split('\n');
const numbers = lines.map(line => parseInt(line));
const counts = {};

// Bubble sort the values for keys in descending order
const sortKeysByCountsDescending = () => {
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
};

// Grab the first three in the array
const getThreeHighestKeysByCounts = (arr) => {
    return arr.slice(0, 3);
};

// Grab the last three in the array
const getThreeLowestKeysByCounts = (arr) => {
    return arr.slice(arr.length - 3, arr.length);
};

// Populate the counts object with the number of times each number appears
const populateCounts = (ns) => {
    for (const n of ns) {
        counts[n] = (counts[n] || 0) + 1;
    }
};

populateCounts(numbers);

const sortedKeys = sortKeysByCountsDescending();
const threeHighestKeys = getThreeHighestKeysByCounts(sortedKeys);
const threeLowestKeys = getThreeLowestKeysByCounts(sortedKeys);

console.log('product of three highest keys by counts:', threeHighestKeys.reduce((acc, key) => acc * key, 1));
console.log('product of three lowest keys by counts:', threeLowestKeys.reduce((acc, key) => acc * key, 1));