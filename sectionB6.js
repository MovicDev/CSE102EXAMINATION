function evaluateGrade(score) {
	if (score < 1.5) {
		console.log('fail');
	} else if (score >= 1.5 && score <= 2.39) {
        console.log('third class');
	} else if (score >= 2.4 && score <= 3.49) {
		console.log('second class lower');
	} else if (score >= 3.5 && score <= 4.49) {
		console.log('second class upper')
	} else if (score >= 4.5 && score <= 5.0) {
		console.log('first class');
	} else {
		console.log('invalid score');
	}
}








