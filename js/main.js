//* 1. Write a function that takes a string and returns the longest word in it.

//? -----
// Big O notation (O) = how the cost grows when the input grows.
// n = the size of the input (characters in a string, items in a list).

// O(...) describes how the cost grows when the input grows, and the “cost” can be two things:
// Time: how many steps the code takes.
// Space: how much extra memory the code uses.

// Time O(n):  steps grow in a straight line with the input.
//             10x bigger input -> about 10x more steps.
// Space O(n): extra memory grows in a straight line with the input.
//             10x bigger input -> about 10x more memory.

// Linear scan means you go through the values once, from start to end. One pass means the time grows in a straight line with the input, so Time: O(n).
//? -----


// Problem: Longest Word in a String (JS #1)
// Pattern: Linear scan + "best so far" variable (running max)
// Trick: Split into words, loop once, and keep the longest word seen so far.
//        Replace it only when the new word is strictly longer (so ties keep the first one).
// Time: O(n) where n = number of characters (split and the loop each touch the text once)
// Space: O(n) for the words array


function longest_word(str){
    let words_array = str.split(" ")
    let longest_word = ""
    for (let word of words_array){
        longest_word =  longest_word.length < word.length ? word : longest_word
    }
    return longest_word
}

// console.log(longest_word("My name is Muhammmad Azan"))



//* 2. Given an array of integers, move all zeros to the end while maintaining the relative order of the non-zero elements.

// Problem: Move all zeros to end & maintine non zero elements order (JS #2)
// Pattern: Two pointer (reader and writer), in place
// Trick : The reader scans every item. The writer marks the next spot for a non-zero.
//       The writer never gets ahead of the reader, so nothing unread is overwritten.
//       After the scan, fill from the writer to the end with zeros.

// Time: O(n), steps grow in a straight line with the input.
//             10x bigger input -> about 10x more steps.

// Space: O(1), only two position variables, no new array
        // so even if the input gets bigger the memory not increases
        // memory remain same we are changing the original array in place


let arr = [0, 1, 0, 3, 12]

function move_zeros(array){
    writer = 0
    reader = 0
    for (let value of array){

        if (value != 0){
            arr[writer] = value
            writer+=1
        }   
    reader+=1
    }

    while (writer < reader){
        array[writer] = 0
        writer+=1
    }
    return array
}

// console.log(move_zeros(arr))


//* 3. Write a function to deeply flatten an array of arbitrarily nested arrays (e.g., `[1, [2, [3, 4]]]`).

// problem : flatte a nested array
// pattern : recursion
// Base case (stop): a value that is NOT an array is added straight to the result.
// Recursive case: a value that IS an array -> call the same function on it,   get back a flat list, and merge it into the result.
// trick : the function trusts that every recursive call returns an already-flat list, so each level only has to merge flat lists together.
// Time: O(n * d) in the worst case, where n = total number of items and d = how deep the nesting goes.
//       The spread [...a, ...b] builds a new array and copies everything collected so far,
//       so with deep nesting the same items get copied again and again.
//       In the worst case (very deep nesting) this can grow toward O(n^2).
// space : O(n) (for the result, plus the recursion depth) as input increase the space (memory) also increase to store new flatted array

nested_array = [1,2,[3,4,[5,6]]]
function flatten_array(array){
    let flattenArray = []

    for (let val of array){
        
        if(Array.isArray(val)){
            let result = flatten_array(val)
            flattenArray = [...flattenArray , ... result]

        }else{
            flattenArray.push(val)
        }
    }

    return flattenArray
}
// console.log(flatten_array(nested_array))


//* 4 Implement a function that chunks an array into smaller arrays of a specified size.

// problem : chunks an array into smaller pieces based on the size defined
// pattren : stride loop + slice
// trick : step the loop by size instead of 1, so each slice(i, i + size) grabs exactly one chunk, and slice shortens the last chunk on its own when items are left over.
// time O(n) : As size of input increases the step will also increase to create chunks
// space O(n) : As size of input increase the memory increase bcz of new array creation

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function chuck_array(array , size){
    if(size <= 0){
        return array
    }
   const  newArray = []
    for (let i = 0; i < array.length; i+=size) {
        newArray.push(array.slice(i,size+i))       
    }

    return newArray
}

// console.log(chuck_array(nums , 2))
// console.log(chuck_array(nums , 3))
// console.log(chuck_array(nums , 0))


//* 5. Find the missing number in an array containing numbers from 1 to N, where one number is missing.

// pattern : math / sum difference
// trick : the array is one item short of the full set 1 to N, so N = length + 1. Total of 1 to N (by formula or by a loop) 
// minus the actual sum of the array leaves exactly the missing number

// time O(n) : one pass to sum the array. The loop version adds a second pass for 1 to N, but two passes is still O(n), because constants are dropped
// space O(1) : only a few numbers are held (n, the totals), and nothing grows with the input size

function find_missing_num(array){

    // with formula
    // let n = array.length + 1
    // let missing = n*((n+1)/2) 
    // let total = 0
    // for (let val of array){
    //     total+=val
    // }
    // return missing - total 

    //* without formula
//     let n = array.length + 1
//     let counter = 0
//     let currTotal = 0
//     for (let i = 1; i <= n ; i++){
//         counter+=i
//     }   
    
//     for (let val of array){
//         currTotal += val
//     }

//    return counter - currTotal

}


// console.log(find_missing_num([1, 2, 4, 5]))
// console.log(find_missing_num([3, 1, 2, 5]))
// console.log(find_missing_num([1, 2, 3, 4, 5, 6, 7, 9, 10]))
// console.log(find_missing_num([10, 8, 9, 7, 6, 5, 4, 3, 1]))


//* 6 Write a function to find the first non-repeating character in a string.

// pattern : Frequency Map / Hash Counter
// trick : First loop counts frequencies; second lookup finds the first match.

// Time : O(n) as input size increase (means the larger the string) the steps (time) aslo increase
// Space : O(n) (or O(u) for unique characters) because the object stores keys proportional to the unique characters in the string.
// so either space will grow as size of input grows = 0(n)
// or space will grow only to how much unique characters we stored in dict regardless how large the size of input be so = O(u)


function first_non_repeat_char(str){
    if (str.length == 0) return false

    let track = {}
    for (let val of str){
        track[val] = (track[val] || 0) + 1
    }

    for (let key in track){
         if (track[key] == 1){
            return key
         }
    }

    return false



}


// console.log(first_non_repeat_char("swiss"))
// console.log(first_non_repeat_char("loveleetcode"))


//* 7. Create a function that takes a string and capitalizes the first letter of every word.

//* pattren : split → filter → map → join chain.
//* trick : split the string on " " (not “each item”), then filter out empty strings, then map each word to first letter upper and the rest lower
//* time : O(n)
//* space : O(n)

function captilize_str(str){
    // let finalStr = ""
    // if (str.trim() === '') return ''

    // for (let val of str.split(" ")){
    //     if (val.trim() == "" ){
    //         continue
    //     }
    //     finalStr += val[0].toUpperCase() + val.slice(1,).toLowerCase() + " "

    // }


    // return finalStr.trim()


    //* second
    // str.split(" ") and .split(/\s+/) are same it just use for if there is any escape sequence charater in the stirng i.e "a\tb"
    return str.trim().split(/\s+/)
    .filter((items)=> items.trim() != '')
    .map((items)=> items[0].toUpperCase() + items.slice(1,).toLowerCase())
    .join(" ")

    
}


// console.log(captilize_str("  tHe qUICK   brown-fox jumps oVER the lazy dog  "))
// console.log(captilize_str("hello world from javascript"))



//* 8. Find the intersection (common elements) of two arrays without using the built-in `.filter()` method initially.
// pattern : hash set lookup
// trick : put one array into a set, then walk the other array and ask the set "do you have this?", which is a constant-time check instead of a scan. Remove an item from the set once it's reported so duplicates don't repeat
// time O(n + m) : one pass to fill the set, one pass over the other array, and every lookup is constant
// space O(n) : the set holds the items of the first array, plus the result, at most min(n, m)
function find_common(arr1 , arr2){
    let set = new Set()
    let common = []
    
    if ((arr1.length == 0 && arr2.length == 0)){
        return []
    }

    for (let val of arr1){
        set.add(val)
    }

    for ( let val of arr2){
       if(set.has(val) ){
        common.push(val)
        set.delete(val)
           }
    }

    return  common






}


// console.log(find_common([1, 2, 3, 4], [3, 4, 5, 6]))
// console.log(find_common([5, 1, 9], [9, 5, 7] ))
// console.log(find_common([], [])) 
// console.log(find_common([], [1, 2] )) 
// console.log(find_common([7], [7])) 
// console.log(find_common([1, 2, 3], [4, 5, 6]))
// console.log(find_common([1, 2, 2, 3], [2, 2, 4] ))


//* 9 Write a function to check if two strings are perfect anagrams of each other.

// pattern : frequency map (hash map counting)
// trick : if the lengths differ, return false. Otherwise +1 for each char of str1 and -1 for each char of str2. Anagrams leave every count at 0
// time O(n) : two passes one after the other is 2n, and constants are dropped, so O(n)
// space O(k) : // space O(k) : the object holds one entry per distinct character, so memory depends on how many different characters there are in the string
// , not on string length
function checkAnagrams(str1 , str2){
    let track = {}
    if(str1.length != str2.length ){
        return false
    }

    for (let val of str1){
        track[val] = (track[val] || 0) + 1
    }
    for(let val of str2){
        track[val] = track[val] -1
    }

   return Object.values(track).every((item)=> item == 0)




}

console.log(checkAnagrams("listen", "silent" ))
console.log(checkAnagrams("abc", "abcd"))


