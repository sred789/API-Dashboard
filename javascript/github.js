const githubOutput = document.getElementById("github-output");
const githubInput = document.getElementById("github-user-input");

async function getGitHubUser(GitHubUser) {
  try {
    const username = githubInput.value.trim();

    if (!username) {
      githubOutput.innerHTML = "⚠️ Please enter a GitHub username.";
      return;
    }

    const response = await fetch("https://api.github.com/users/" + GitHubUser);

    if (!response.ok) {
      throw new Error(`User not found (${response.status})`);
    }
    const data = await response.json();

    githubOutput.innerHTML = `
      <img 
        src="${data.avatar_url}" 
        alt="${data.login}'s avatar" 
        width="100" 
        height="100" 
        style="border-radius: 50%; margin-bottom: 10px;"
      />
      <h3>${data.name || data.login}</h3>
      <p>💼 ${data.company || "No company listed"}</p>
      <p>📍 ${data.location || "No location provided"}</p>
      <p>👥 Followers: ${data.followers}</p>
      <p>🔗 <a href="${data.html_url}" target="_blank">View Profile</a></p>
    `;
  } catch (error) {
    console.error("Error fetching github user: " + error);
    githubOutput.innerHTML = "Could not retrieve github user data.";
  }
}
