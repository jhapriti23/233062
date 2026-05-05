const axios = require("axios");

// Priority Map
const priorityMap = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
};

// Min Heap Class
class MinHeap {
    constructor() {
        this.heap = [];
    }

    compare(a, b) {
        // weight compare
        if (a.weight === b.weight) {
            return new Date(a.Timestamp) - new Date(b.Timestamp);
        }
        return a.weight - b.weight;
    }

    push(val) {
        this.heap.push(val);
        this.bubbleUp();
    }

    pop() {
        if (this.heap.length === 1) return this.heap.pop();

        const top = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return top;
    }

    bubbleUp() {
        let i = this.heap.length - 1;
        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);
            if (this.compare(this.heap[i], this.heap[parent]) >= 0) break;
            [this.heap[i], this.heap[parent]] = [this.heap[parent], this.heap[i]];
            i = parent;
        }
    }

    bubbleDown() {
        let i = 0;
        let n = this.heap.length;

        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let smallest = i;

            if (left < n && this.compare(this.heap[left], this.heap[smallest]) < 0) {
                smallest = left;
            }
            if (right < n && this.compare(this.heap[right], this.heap[smallest]) < 0) {
                smallest = right;
            }

            if (smallest === i) break;

            [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
            i = smallest;
        }
    }
}

async function getTopNotifications() {
    try {
        const response = await axios.get("http://20.207.122.201/evaluation-service/notifications");

        const notifications = response.data.notifications;

        const heap = new MinHeap();

        for (let n of notifications) {
            n.weight = priorityMap[n.Type];

            heap.push(n);

            if (heap.heap.length > 10) {
                heap.pop(); // remove lowest priority
            }
        }

        // Final result (descending order)
        const result = heap.heap.sort((a, b) => {
            if (b.weight === a.weight) {
                return new Date(b.Timestamp) - new Date(a.Timestamp);
            }
            return b.weight - a.weight;
        });

        console.log("Top 10 Notifications:");
        console.log(result);

    } catch (err) {
        console.error("Error:", err.message);
    }
}

getTopNotifications();