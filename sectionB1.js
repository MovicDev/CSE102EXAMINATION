function generateFibonacci(n) {
	if (n <= 0) {
		console.log('invalid number');
		}
	if (n === 1){
			console.log([0]);
	}
	let fibnacciSequence = [0, 1];
	for (let i = 2; i < n; i++) {
		fibnacciSequence.push(fibnacciSequence[i - 1] + fibnacciSequence[i - 2]);
	}
	return fibnacciSequence;
}

// This is the example on how to console log the function
console.log(generateFibonacci(10)); 



