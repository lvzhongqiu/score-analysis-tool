class RequestQueue {
  constructor(concurrency = 1) {
    this.concurrency = concurrency; // 同时并发数
    this.queue = [];
    this.running = 0;
    this.processing = false; // 标记是否正在处理队列
  }

  stop() {
    this.queue = [];
    this.running = 0;
    this.processing = false;
  }

  async add(requestFunction) {
    if (typeof requestFunction !== 'function') {
      throw new Error('requestFunction must be a function');
    }
    this.queue.push(requestFunction);
    if (!this.processing) {
      this.processing = true;
      await this.runQueue();
      this.processing = false;
    }
  }

  async runQueue() {
    while (this.running < this.concurrency && this.queue.length > 0) {
      this.running++;
      const requestFunction = this.queue.shift();

      // 使用 Promise 来避免直接在循环中 await
      Promise.resolve()
        .then(async () => {
          await requestFunction();
        })
        .finally(() => {
          this.running--;
          if (this.queue.length > 0 && this.running < this.concurrency) {
            this.runQueue(); // 继续处理队列
          }
        });
    }
  }
}
export default RequestQueue;
