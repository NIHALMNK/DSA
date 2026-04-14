// let arr=[22, 5, 87, 13, 45, 99, 61]

// function recursionArray(arr){
//   if(arr.length == 0)return
//   console.log(arr[arr.length-1])
  
// recursionArray(arr=arr.slice(0,arr.length-1))
// }


// recursionArray(arr)
//------------------------------------------------------------>
// let n=5


// function factorial(n){
//   if(n==0)return  1
//   return n*factorial(n-1)
// }
// console.log(factorial(n))
//------------------------------------------------------------>

// let n=6

// function fibbnocci(n){
//   if(n==0)return 0
//   if(n==1)return 1
//   return fibbnocci(n-1)+fibbnocci(n-2)
// }
// console.log(fibbnocci(n))

//------------------------------------------------------------>

// let arr=[22, 5, 87, 13, 45, 99, 61]

// function sum(arr){
//   let sum=0
//   for(let i=0 ; i< arr.length ; i++){
//     sum+=arr[i]
//   }
// return sum
  
// }
// console.log(sum(arr));
//------------------------------------------------------------>
// let arr=[22, 5, 87, 13, 45, 99, 61]

// function sum(arr ,n){
//   if(n<=0)return 0 ;
//   return sum(arr,n-1)+arr[n-1]
// }
// console.log(sum(arr,arr.length));
//------------------------------------------------------------>

// function power(a,b){
//     let res=1;
//     for(let i=0 ; i<b ; i++){
//         res*=a
//     }
//     return res
// }
// console.log(power(2,5));

//------------------------------------------------------------>

// function power(a,b){
//     if(b==0)return 1
//     return a*power(a,b-1)
// }

// console.log(power(2,5));

//------------------------------------------------------------>
// function gdc(a,b){
//     while(b!==0){
//         let temp=b
//         b=a%b;
//         a=temp
//     }
//     return a
// }
// console.log(gdc(48,18));
//------------------------------------------------------------>

// function gdc(a,b){
//     if(b==0)return a
//     return gdc(b,a%b)
// }
// console.log(gdc(48,18));

//------------------------------------------------------------>

// let arr=[22, 5, 87, 13, 45, 99, 61]

// function reverse(arr){
//     let n=Math.floor(arr.length/2)

//     for(let i=0 ;i<n;i++){
//         [arr[i],arr[arr.length-1-i]]=[arr[arr.length-1-i],arr[i]]
//     }
// return arr

// }
// console.log(reverse(arr));

//------------------------------------------------------------>
// let arr=[22, 5, 87, 13, 45, 99, 61]
// function reverse(arr,left=0,right=arr.length-1){
//      if(left >= right)return arr;

//      [arr[left], arr[right]] = [arr[right], arr[left]];
//      return reverse(arr,left+1,right-1)
// }
// console.log(reverse(arr));

//------------------------------------------------------------>

// function palandrome(str , left=0 , right=str.length-1){
// if(left >= right)return true;

// if(str[left] !== str[right])return false;

// return palandrome(str,left+1,right-1)
// }
// console.log(palandrome("malayalam"));

//------------------------------------------------------------>
// let arr=[22, 5, 87, 13, 45, 99, 61]

// function min(arr,n=arr.length){
//     if(n===1)return arr[0]
//     return Math.min(arr[n-1],min(arr,n-1))
// }


// console.log(min(arr));
//------------------------------------------------------>>>
// let arr=[22, 5, 87, 13, 45, 99, 61]

// function print(arr,n=arr.length, i=0){
//     if(i==n)return arr[n-1]
//     return console.log(arr[i]),print(arr,n,i+1);
    
// }
// print(arr)

//-------------------------------------------------------->>>>>
// function prime(n,i=2){
//     if(n<=1)return false;
//     if(n == 2)return true;
//     if(i>Math.sqrt(n))return true
//     if(n%i==0)return false;
//     return prime(n,i+1)
// }
// console.log(prime(11));

//--------------------------------------------------------->>>>>>
// function linearSearchRecursive(arr, target, index = 0) {
//   if (index >= arr.length) return -1;       
//   if (arr[index] === target) return index;  
//   return linearSearchRecursive(arr, target, index + 1); 
// }

// console.log(linearSearchRecursive([5, 2, 9, 1, 7], 9)); 



const fileSystem = {
  name: 'root',
  files: ['file1.txt', 'file2.txt'],
  folders: [
    {
      name: 'docs',
      files: ['doc1.pdf', 'doc2.pdf'],
      folders: [
        {
          name: 'personal',
          files: ['resume.docx'],
          folders: [],
        },
      ],
    },
    {
      name: 'images',
      files: ['photo1.jpg', 'photo2.jpg'],
      folders: [],
    },
  ],
};
// ['file1.txt', 'file2.txt', 'doc1.pdf', 'doc2.pdf', 'resume.docx', 'photo1.jpg', 'photo2.jpg']

function seperarte(obj){
    let res=[]
    let stack=[obj]

    
   
}
console.log(seperarte(fileSystem));







