<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Text To Word</title></head><body><p>// Interactive Quiz</p>
<p>const options = document.querySelectorAll('.option');</p>
<p>const result = document.getElementById('result');</p>
<p>&nbsp;</p>
<p>options.forEach(button =&gt; {</p>
<p>&nbsp; button.addEventListener('click', () =&gt; {</p>
<p>&nbsp; &nbsp; const answer = button.textContent;</p>
<p>&nbsp; &nbsp; if (answer === '4') {</p>
<p>&nbsp; &nbsp; &nbsp; result.textContent = '✓ Correct! 2 + 2 = 4';</p>
<p>&nbsp; &nbsp; &nbsp; result.style.color = 'green';</p>
<p>&nbsp; &nbsp; } else {</p>
<p>&nbsp; &nbsp; &nbsp; result.textContent = '✗ Wrong! Try again.';</p>
<p>&nbsp; &nbsp; &nbsp; result.style.color = 'red';</p>
<p>&nbsp; &nbsp; }</p>
<p>&nbsp; });</p>
<p>});</p>
<p>&nbsp;</p>
<p>// Fetch API - Random Joke</p>
<p>const getJokeBtn = document.getElementById('getJoke');</p>
<p>const jokeDisplay = document.getElementById('joke');</p>
<p>&nbsp;</p>
<p>getJokeBtn.addEventListener('click', async () =&gt; {</p>
<p>&nbsp; jokeDisplay.textContent = 'Loading joke...';</p>
<p>&nbsp;&nbsp;</p>
<p>&nbsp; try {</p>
<p>&nbsp; &nbsp; const response = await fetch('https://official-joke-api.appspot.com/random_joke');</p>
<p>&nbsp; &nbsp; const data = await response.json();</p>
<p>&nbsp; &nbsp; jokeDisplay.textContent = `${data.setup} - ${data.punchline}`;</p>
<p>&nbsp; } catch (error) {</p>
<p>&nbsp; &nbsp; jokeDisplay.textContent = 'Failed to fetch joke. Please try again.';</p>
<p>&nbsp; &nbsp; console.error('Error:', error);</p>
<p>&nbsp; }</p>
<p>});</p></body></html>