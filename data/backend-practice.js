// const xhr = new XMLHttpRequest();

// xhr.addEventListener("load", () => {
//   console.log(xhr.response);
// });
// xhr.open("GET", "https://supersimplebackend.dev/greeting");
// xhr.send();
async function LoadBackendDate() {
  try {
    const response = await fetch("https://supersimplebackend.dev/greeting", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.status >= 400) {
      throw response;
    }

    const text = await response.json();
    console.log(text);
  } catch (error) {
    if (error.status == 400) {
      const errorMessage = await error.json();
      console.log(errorMessage);
    } else {
      console.log("network problem please try again later");
    }
  }
}

LoadBackendDate();
