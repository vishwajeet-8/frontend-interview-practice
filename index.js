// class Bts {
//   // constructor call
//   constructor() {
//     this.root = null;
//   }

//   // insertion node in tree
//   insert(value) {
//     const newNode = new Node(value); //create a new node
//     if (this.root === null) {
//       this.root = newNode; //insert in root
//       return this;
//     } else {
//       let current = this.root;
//       if (value < current.value) {
//         while (true) {
//           if (current.left === null) {
//             current.left = newNode; // insert in left node
//             return this;
//           } else {
//             current = current.left; // traverse to the left
//           }
//         }
//       } else if (value > current.value) {
//         while (true) {
//           if (current.right === null) {
//             current.right = newNode; // insert in the right node
//             return this;
//           } else {
//             current = current.right; // traverse to the right
//           }
//         }
//       }
//     }
//   }

//   //searching node in tree
//   search(value) {
//     if (this.root === null) return false;
//     let current = this.root;
//     let found = false;
//     while (current && !found) {
//       if (value < current.value) {
//         current = current.left;
//       } else if (value > current.value) {
//         current = current.right;
//       } else return true;
//     }
//     return false;
//   }

//   DFSPreOrder() {
//     let queue = [];
//     function traverse(node) {
//       queue.push(node.value);
//       if (node.left) traverse(node.left);
//       if (node.right) traverse(node.right);
//     }
//     traverse(this.root);
//     return queue;
//   }

//   DFSPostOrder() {
//     let queue = [];
//     function traverse(node) {
//       if (node.left) traverse(node.left);
//       if (node.right) traverse(node.right);
//       queue.push(node.value);
//     }
//     traverse(this.root);
//     return queue;
//   }

//   // DFSInOrder() {
//   //   let queue = [];
//   //   function traverse(node) {
//   //     if (!node) return;
//   //     if (node.left) traverse(node.left);
//   //     queue.push(node.value);
//   //     if (node.right) traverse(node.right);
//   //   }
//   //   traverse(this.root);
//   //   return queue;
//   // }
//   DFSInOrder() {
//     const result = [];
//     if (!this.root) return result;

//     function traverse(node) {
//       if (!node) return;

//       traverse(node.left);
//       result.push(node.value);
//       traverse(node.right);
//     }

//     traverse(this.root);
//     return result;
//   }
// }

// class Node {
//   constructor(value) {
//     this.value = value;
//     this.left = null;
//     this.right = null;
//   }
// }

// const tree = new Bts();
// tree.insert(10);
// tree.insert(15); //right
// tree.insert(6); //left
// tree.insert(1);
// tree.insert(3);
// tree.insert(20);
// // console.log(tree.search(1));
// // console.log(tree.search(11));
// // console.log(tree.search(15));
// // console.log(tree.search(20));
// // console.log(tree.search(200));
// // console.log(tree.search(10));
// // console.log(tree.search(100));
// console.log(tree.DFSPreOrder());
// console.log(tree.DFSPostOrder());
// console.log(tree.DFSInOrder());

const obj = {
  name: "vishwa",
  x: () => console.log(this),
};
obj.x();

const obj2 = {
  name: "viswa",
  y: function () {
    x = () => console.log(this.name);
    x();
  },
};

obj2.y();
