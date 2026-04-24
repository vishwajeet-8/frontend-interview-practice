var sortArray = function (nums) {
  if (nums.length == 1) return nums;
  let popnum = nums.pop();
  sortArray(nums);
  return merge(nums, popnum);
};

var merge = function (nums, ele) {
  if (nums.length == 0 || nums[nums.length - 1] <= ele) {
    nums.push(ele);
    return nums;
  }
  if (nums[nums.length - 1] > ele) {
    let popnum = nums.pop();
    merge(nums, ele);
    nums.push(popnum);
  }
  return nums;
};

let nums = [
  -5608, -13423, -8369, 16948, 8255, 963, -7547, -15801, 13683, 3165, 4878,
  5189, 2739, -16357, 9539, 7594, -12733, -13709, 8319, -13757, 3058, -13768,
  2316, 13190, 459, 19593, -9457, -18022, 5908, 9305, -16493, 1780, 12605,
  12775, 18021, 5194, 11046, 7074, 5408, 13928, -4107, 19755, 3899, 17786,
];

console.log(sortArray(nums));
