const arr = [1, 2, 2, 2, 3, 3, 4]

// let count = {}

// arr.map(number => {
//     if(count[number]) {
//         count[number] += 1
//     } else {
//         count[number] = 1
//     }
// })

let count = new Map()

arr.forEach(number => {
    if (count.has(number)) {
        count.set(number, count.get(number) + 1)
    } else {
        count.set(number, 1)
    }
})

// O(n^2)
function twoSum(arr: number[], target: number): number | number[] {
    for (let i = 0; i < arr.length; i++) {
        let j = 0;
        for (j = 0; j < arr.length; j++) {
            if (arr[i] + arr[j] === target && i != j) return [arr[i], arr[j]]
        }
    }
    return -1
}

// O(n)
function twoSumFaster(arr: number[], target: number) {
    const seen = new Map()
    let possible = []
    for (let num of arr) {
        let needed = target - num
        if (seen.has(needed)) {
            return [needed, num]
        } else {
            seen.set(num, true)
        }
    }
    return -1
}

function twoPointer(arr: number[], target: number) {
    let head: number = 0
    let tail: number = arr.length - 1
    while (head < tail) {
        if (arr[head] + arr[tail] === target) {
            return [arr[head], arr[tail]]
        } else if (arr[head] + arr[tail] < target) {
            head++
        } else if (arr[head] + arr[tail] > target) {
            tail--
        }
    }
    return -1
}

function slidingWindow(arr: number[], k: number): number {
    // if(arr.length < k) return -1
    let maxSum = 0
    let windowSum = 0
    for (let i = 0; i < k; i++) {
        windowSum += arr[i]
    }
    maxSum = windowSum
    let head = 0
    for(let tail = k; tail<arr.length; tail++) {
        windowSum = windowSum - arr[head] + arr[tail]
        maxSum = Math.max(windowSum, maxSum)
        head++
    }
    return maxSum
}

interface BirdType {
    wings: 2;
}

// Variable-size sliding window problem

function variableSlidingWindow(arr: number[], target: number): number | number[] {
    let sum = 0
    let windowStart = 0
    let windowEnd = 0
    let maxLength = 0
    let bestWindow = {start: 0 , end: 0}
    Math.abs(10 - 8)

    for(windowEnd = 0; windowEnd < arr.length; windowEnd++) {
        sum = sum + arr[windowEnd]
        while(sum > target && windowStart < arr.length) {
            sum = sum - arr[windowStart]
            windowStart++
        }
        if(sum === target && windowEnd - windowStart + 1 > maxLength) {
            maxLength = windowEnd - windowStart + 1
            bestWindow.start = windowStart
            bestWindow.end = windowEnd
        }
    }
    
    if(maxLength === 0) return -1

    let subArray = []
    for(let i = bestWindow.start; i<=bestWindow.end; i++) {
        subArray.push(arr[i])
    }
    return subArray
}

const arr3 = [1, 2, 1, 1, 1, 3, 3, 2]
const arr2 = [1, 12, 22, 3, 7, 2, 26, 7, 11, 9]
const sortedArr = [1, 3, 6, 7, 12, 16, 21, 26, 31]
const target = 29
console.log(twoSum(arr2, target))
console.log(twoSumFaster(arr2, target))
console.log(twoPointer(sortedArr, target))
console.log(slidingWindow(arr2, 3))
console.log(variableSlidingWindow(arr3, 10))


function isAnagram(string1: string, string2: string): boolean {
    let frequency1: any = {}
    let frequency2: any = {}

    const arr1 = string1.split("")
    const arr2 = string2.split("")

    if(arr1.length != arr2.length) return false

    // building the frequency maps
    arr1.forEach(char => {
        if(!frequency1[char]) {
            frequency1[char] = 1
        } else {
            frequency1[char] = frequency1[char] + 1
        }
    })
    arr2.forEach(char => {
        if(!frequency2[char]) {
            frequency2[char] = 1
        } else {
            frequency2[char] = frequency2[char] + 1
        }
    })

    for(let i=0; i<arr1.length; i++) {
        if(frequency1[arr1[i]] != frequency2[arr1[i]]) return false
    }

    return true
}

console.log(isAnagram("ccac", "accz"))