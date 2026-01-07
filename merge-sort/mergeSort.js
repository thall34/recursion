function mergeSort(array) {
    if (array.length <= 1) {
        return array;
    }

    const mid = Math.floor(array.length / 2)
    // calculates the middle as half the array length rounded down
    const left = array.slice(0, mid);
    // creates new array with values starting at index 0 in the array and going to the middle index
    const right = array.slice(mid, array.length)
    // creates new array with values starting at middle index and going to the end of the array
    return merge(mergeSort(left), mergeSort(right))
    // recursively runs merge sort until each array is a single value

    function merge(left, right) {
        const result = [];
        while (left.length && right.length) {
            // while the lengths of both arrays are more than 0 run this
            if (left[0] <= right[0]) {
                // if left value at 0 index is less than right value at 0 index 
                result.push(left.shift());
                // pushes element at index 0 in left array to the results array
            } else {
                // if right value at 0 index is less than left value at 0 index
                result.push(right.shift());
                // pushes element at index 0 in right array to the results array
            }
        }

        while (left.length) {
            result.push(left.shift())
        }
        // if right length is 0 and left is still more than 0, run this
        // pushes element at index 0 in left array to results array

        while (right.length) {
            result.push(right.shift())
        }
        // if left length is 0 and right is still more than 0, run this
        // pushes element at index 0 in right array to results array

        return result
    }
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]))