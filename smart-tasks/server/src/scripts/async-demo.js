const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

console.time('sequential');
await wait(300, 'a');
await wait(300, 'b');
await wait(300, 'c');
console.timeEnd('sequential'); // about 900 ms

console.time('parallel');
await Promise.all([wait(300, 'a'), wait(300, 'b'), wait(300, 'c')]);
console.timeEnd('parallel'); // about 300 ms

const forgot = wait(100, [1, 2, 3]);
console.log('Forgot await:', forgot); // Promise { <pending> }, not the array

const results = await Promise.allSettled([wait(50, 'ok'), Promise.reject(new Error('failed'))]);
console.log(results.map((r) => r.status)); // [ 'fulfilled', 'rejected' ]