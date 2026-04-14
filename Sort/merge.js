

function merge(arr){
    if(arr.length<2)return arr;

    let mid=Math.floor(arr.length/2);
    let left=arr.slice(0,mid);
    let right=arr.slice(mid);

    return mergeSort(merge(left),merge(right));
}

function mergeSort(left,right){
    let res=[]
    let i=0 ,j=0;
    
    while(i<left.length && j<right.length){
        if(left[i]<right[j]){
            res.push(left[i])
            i++
        }else{
            res.push(right[j])
            j++
        }
    }

    return res.concat(left.slice(i),right.slice(j))
}
let arr=[5, 3, 8, 4, 2]
console.log(merge(arr));
