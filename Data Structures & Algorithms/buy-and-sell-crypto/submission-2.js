class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let max = 0;
        let minPrice = Infinity;
        for(let i=0;i<prices.length;i++){
            if(prices[i] < minPrice){
                minPrice = prices[i];
            } else {
                let profit = prices[i] - minPrice;
                if(profit > max){
                    max = profit;
                }
            }
        }
        return max;
    }
}