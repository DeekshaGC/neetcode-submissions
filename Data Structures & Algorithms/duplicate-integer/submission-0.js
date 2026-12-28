class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let obj = {}
        for(let i=0;i<nums.length;i++){
            let count =1
            if(obj[nums[i]]){
                obj[nums[i]] = ++count
            }else{
                obj[nums[i]] = count
            }
        }
        for (let key in obj){
            if(obj[key]>=2){
                return true;
                break;
            }
        }
        return false;
    }
}
