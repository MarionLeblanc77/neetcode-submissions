class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isIsomorphic(s, t) {
        let map = new Map
        let sArray = s.split('')
        let tArray = t.split('')
        for (let i = 0 ; i < s.length ; i++){
            if (map.has(sArray[i])) {
                if (map.get(sArray[i]) !== tArray[i]) return false
            }
            else {
                for (const value of map.values()){
                    if (value === tArray[i]) {
                        return false
                    }                    
                }
                map.set(sArray[i], tArray[i])
            }
        }
        return true
    }
}
