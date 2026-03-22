const srchBtn = document.getElementById("srchBtn");
const username = document.getElementById("username");
const showUser = document.querySelector(".showUser");
const profileImg = document.getElementById("profileImg");
const usernameShow = document.getElementById("usernameShow");
const repoCnt = document.getElementById("repoCnt");
const followersCnt = document.getElementById("followersCnt");
const followingCnt = document.getElementById("followingCnt");
const profileLink = document.getElementById("profileLink");
const noUser = document.querySelector(".noUser");

srchBtn.addEventListener("click", () => {
  const usernameVal = username.value;

  if (usernameVal !== "") {
    getData();
  } else {
    alert("Enter GitHub Username.");
    document.querySelector(".showUser").classList.add("d-none");
    document.querySelector(".showUser").classList.remove("d-flex");

    noUser.style.display = "none";
  }
});

async function getData() {
  try {
    const usernameVal = username.value;

    let response = await fetch(`https://api.github.com/users/${usernameVal}`);

    if (response.ok) {
      let data = await response.json();
      profileImg.src = data.avatar_url;
      usernameShow.textContent = data.login;
      repoCnt.textContent = data.public_repos;
      followersCnt.textContent = data.followers;
      followingCnt.textContent = data.following;
      profileLink.href = data.html_url;
      showUser.style.display = "block";

      document.querySelector(".showUser").classList.remove("d-none");
      document.querySelector(".showUser").classList.add("d-flex");
      noUser.style.display = "none";
    } else {
      noUser.style.display = "block";

      document.querySelector(".showUser").classList.add("d-none");
      document.querySelector(".showUser").classList.remove("d-flex");
    }
  } catch (error) {
    console.log("Error in fetching data", error);
  }
}
