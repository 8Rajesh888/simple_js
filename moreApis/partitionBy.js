const partitionBy = function (items, selectKey) {
    const selections = items.map(selectKey)
    const result = [];
    for (let index = 0; index < items.length; index++) {
        if (selections[index] === selections[index + 1]) {
            result.push([items[index], items[index + 1]])
            index++;
        }
        else {
            result.push([items[index]])
        }
    }

    console.log(result);
}

partitionBy([1, 3, 2, 4, 5], n => n % 2) //→ [[1, 3], [2, 4], [5]]
