// const xhr = new XMLHttpRequest();

// xhr.addEventListener("load", () => {
//   console.log(xhr.response);
// });
// xhr.open("GET", "https://supersimplebackend.dev/greeting");
// xhr.send();

async function LoadBackendDate() {
  try {
    const response = await fetch("https://amazon.com");
    const date = await response.text();
    console.log(date);
  } catch (error) {
    console.log("your request was blocked by the backend");
  }
}

LoadBackendDate();
