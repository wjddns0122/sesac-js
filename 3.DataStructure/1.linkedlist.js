// 다양한 내가 원하는 형태의 구조를 통해 데이터를 관리하기 위한 기법들..

class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    addToHead(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
    }

    printList() {
        let current = this.head;
        let list = "";
        while (current != null) {
            list += current.value + ' -> ';
            current = current.next;
        }

        console.log(list);
    }
}

const linkedList = new LinkedList();
linkedList.addToHead(3);
linkedList.addToHead(7);
linkedList.addToHead(5);
linkedList.printList();