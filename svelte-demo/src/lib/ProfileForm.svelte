<script lang="ts">
 
  let message: string = $state("Waiting for submission...");


  function formDataToJson(formData: FormData) {
    const obj = Object.fromEntries(formData.entries());
    return obj;
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    message = "Form Submitted!";
    const theForm = e.target as HTMLFormElement;
    if (theForm) {
      const formData = new FormData(theForm);
      console.log(formData);
      message = (formData.get ("username") as string) || "";
      const jsonForm = formDataToJson(formData);
        try {
          const options= { method: "POST", body: formData };
          const response = await fetch("https://httpbin.org/post", options);
          const result = await response.json();
          message = JSON.stringify(result, null, 2);
        } catch (error) {
          message = `Error: ${error}`;
        }  
    }
  }
  
</script>
 
<h1>Submit Your Profile</h1>
<form id="profile-form" onsubmit={handleSubmit}>
  <div>
    <label for="name-input">Name:</label>
    <input
      type="text"
      id="name-input"
      name="username"
      value="Jane Doe"
      required
    />
  </div>
  <div>
    <label for="email-input">Email:</label>
    <input
      type="email"
      id="email-input"
      name="user_email"
      value="jane@example.com"
      required
    />
  </div>
  <div>
    <label for="alias">Alias:</label>
  </div>
  <button type="submit">Submit with Fetch</button>
</form>
 
<h3>Server Response:</h3>
<pre><code id="response-output">{message}</code></pre>
 
<style>
  body {
    font-family: sans-serif;
    max-width: 500px;
    margin: 2rem auto;
  }
  form {
    display: grid;
    gap: 10px;
    border: 1px solid #ccc;
    padding: 1.5rem;
    border-radius: 8px;
  }
  div {
    display: grid;
    grid-template-columns: 1fr 2fr;
    align-items: center;
  }
  label {
    font-weight: bold;
  }
  input {
    padding: 8px;
  }
  button {
    padding: 10px;
    background-color: #007bff;
    color: white;
    border: none;
    cursor: pointer;
  }
  pre {
    background-color: #f4f4f4;
    padding: 1rem;
    border-radius: 8px;
  }
</style>
 