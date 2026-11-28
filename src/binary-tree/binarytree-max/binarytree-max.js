/*
In computer science, a binary tree is a tree data structure in which each node has at most two children, which are referred to as the left child and the right child.

You are given a binary tree. Implement the function `max` which returns the maximal node value in the tree.

Example:

    7
  /   \
  5     2
  \      \
   6      11
  / \    /
  1   9  4

result: 11

If the root node is null, return null.

This function must be recursive: you can't use a loop.

*/

class TreeNode {
  constructor(value, left, right) {
    this.value = value;
    this.left = left;
    this.right = right;
  }
}

const max = (node) => {
  // early return
  if (node === null) return null;
  if (node && node.left === null && node.right === null) {
    return node.value;
  }

  let leftResult = 0;
  let rightResult = 0;
  let result = 0;
  
  if (node && node.left?.value) {
    leftResult =
      max(node.left) > node.left?.value ? max(node.left) : node.left?.value;
  }
  if (node && node.right?.value) {
    rightResult =
      max(node.right) > node.right?.value ? max(node.right) : node.right?.value;
  }
  result = leftResult > rightResult ? leftResult : rightResult;
  return node.value > result ? node.value : result;
};

// Begin of tests
const assert = require("assert");

assert.strictEqual(typeof max, "function");
assert.strictEqual(max.length, 1);
assert.strictEqual(max.toString().includes("for "), false, "don't use a loop");
assert.strictEqual(
  max.toString().includes("while "),
  false,
  "don't use a loop"
);
assert.strictEqual(
  max.toString().includes("max("),
  true,
  "max must be recursive"
);
assert.strictEqual(max(null), null);
assert.strictEqual(max(new TreeNode(42, null, null)), 42);
const tree1 = new TreeNode(
  5,
  new TreeNode(7, null, null),
  new TreeNode(2, null, null),
);
assert.strictEqual(max(tree1), 7);
const tree2 = new TreeNode(
  5,
  new TreeNode(2, null, null),
  new TreeNode(7, null, null),
);
assert.strictEqual(max(tree2), 7);
const tree3 = new TreeNode(
  7,
  new TreeNode(2, null, null),
  new TreeNode(5, null, null),
);
assert.strictEqual(max(tree3), 7);
const tree4 = new TreeNode(
  2,
  new TreeNode(7, new TreeNode(3, null, null), null),
  new TreeNode(5, null, null),
);
assert.strictEqual(max(tree4), 7);
const tree5 = new TreeNode(
  7,
  new TreeNode(
    5,
    null,
    new TreeNode(6, new TreeNode(1, null, null), new TreeNode(9, null, null))
  ),
  new TreeNode(2, null, new TreeNode(11, new TreeNode(4, null, null), null))
);
assert.strictEqual(max(tree5), 11);

// End of tests

console.log("🎉");
