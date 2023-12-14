console.log("custom is running")

window.addEventListener('message', function (event) {
    console.log("received message from parent:'", event.data)
})