class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class Tree {
    constructor(array) {
        this.root = this.buildTree(array);
    }

    buildTree(array) {
        let sorted = [...new Set(array.sort((a, b) => a - b))];

        const build = (arr, start, end) => {
            if (start > end) {
                return null;
            }

            let mid = Math.floor((start + end) / 2);
            let node = new Node(arr[mid]);

            node.left = build(arr, start, mid - 1);
            node.right = build(arr, mid + 1, end);

            return node;
        }

        return build(sorted, 0, sorted.length - 1);
    }

    insert(value) {
        const insertNode = (node, value) => {
            if (node === null) {
                return new Node(value);
            }

            if (value < node.data) {
                node.left = insertNode(node.left, value);
            } else if (value > node.data) {
                node.right = insertNode(node.right, value);
            }

            return node;
        }

        this.root = insertNode(this.root, value);
    }

    deleteItem(value) {
        const deleteNode = (node, value) => {
            if (node === null) {
                return null;
            }

            if (value < node.data) {
                node.left = deleteNode(node.left, value);
                return node;
            } else if (value > node.data) {
                node.right = deleteNode(node.right, value);
                return node;
            } else {
                // Node with no children
                if (node.left === null && node.right === null) {
                    return null;
                }

                // Node with one child
                if (node.left === null) {
                    return node.right;
                } else if (node.right === null) {
                    return node.left;
                }

                // Node with two children
                let temp = node.right;
                while (temp.left !== null) {
                    temp = temp.left;
                }
                node.data = temp.data;
                node.right = deleteNode(node.right, temp.data);
                return node;
            }
        }
        this.root = deleteNode(this.root, value);
    }

    find(value) {
        let current = this.root;
        while (current !== null) {
            if (value < current.data) {
                current = current.left;
            } else if (value > current.data) {
                current = current.right;
            } else {
                return current;
            }
        }
        return null;
    }

    levelOrderForEach(callback) {
        if (!callback) {
            throw new Error("Callback function is required.");
        }
        if (this.root === null) {
            return;
        }

        const queue = [this.root];
        while (queue.length > 0) {
            const node = queue.shift();
            callback(node);
            if (node.left) {
                queue.push(node.left);
            }
            if (node.right) {
                queue.push(node.right);
            }
        }
    }

    inOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback function is required.");
        }
        if (node === null) {
            return;
        }

        this.inOrderForEach(callback, node.left);
        callback(node);
        this.inOrderForEach(callback, node.right);
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback function is required.");
        }
        if (node === null) {
            return;
        }

        callback(node);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) {
            throw new Error("Callback function is required.");
        }
        if (node === null) {
            return;
        }

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node);
    }

    height(value) {
        const node = this.find(value);
        if (node === null) {
            return null;
        }

        const calculateHeight = (node) => {
            if (node === null) {
                return -1;
            }

            const leftHeight = calculateHeight(node.left);
            const rightHeight = calculateHeight(node.right);

            return Math.max(leftHeight, rightHeight) + 1;
        }

        return calculateHeight(node);
    }

    depth(value) {
        let depth = 0;
        let current = this.root;

        while(current !== null) {
            if(value < current.data) {
                current = current.left;
                depth++;
            } else if (value > current.data) {
                current = current.right;
                depth++;
            } else {
                return depth;
            }
        }

        return null;
    }

    isBalanced() {
        const checkBalance = (node) => {
            if (node === null) {
                return { balanced: true, height: -1 };
            }

            const left = checkBalance(node.left);
            const right = checkBalance(node.right);

            const isBalanced = left.balanced && right.balanced && Math.abs(left.height - right.height) <= 1;
            const height = Math.max(left.height, right.height) + 1;

            return { balanced: isBalanced, height: height };
        }

        return checkBalance(this.root).balanced;
    }

    rebalance() {
        if (this.isBalanced()) {
            return;
        }

        const newArray = [];
        this.inOrderForEach(node => newArray.push(node.data));
        this.root = this.buildTree(newArray);
    }
}

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

// Driver script
const randomNumbers = (count, max) => {
    const arr = [];
    for (let i = 0; i < count; i++) {
        arr.push(Math.floor(Math.random() * max));
    }
    return arr;
}

const tree = new Tree(randomNumbers(20, 100));
console.log("Initial tree:");
prettyPrint(tree.root);

console.log("Is balanced:", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach(node => console.log(node.data));

console.log("Pre order:");
tree.preOrderForEach(node => console.log(node.data));

console.log("Post order:");
tree.postOrderForEach(node => console.log(node.data));

console.log("In order:");
tree.inOrderForEach(node => console.log(node.data));

console.log("Unbalancing the tree...");
tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);
tree.insert(105);
prettyPrint(tree.root);

console.log("Is balanced:", tree.isBalanced());

console.log("Rebalancing the tree...");
tree.rebalance();
prettyPrint(tree.root);

console.log("Is balanced:", tree.isBalanced());

console.log("Level order after rebalance:");
tree.levelOrderForEach(node => console.log(node.data));

console.log("Pre order after rebalance:");
tree.preOrderForEach(node => console.log(node.data));

console.log("Post order after rebalance:");
tree.postOrderForEach(node => console.log(node.data));

console.log("In order after rebalance:");
tree.inOrderForEach(node => console.log(node.data));