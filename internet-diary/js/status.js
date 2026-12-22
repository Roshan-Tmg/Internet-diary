const statusMessage = {
    200: "request success",
    301: "Move peramentently",
    401: "unauthorized",
    403: "forbidden",
    404: "Not Found"
}

function statusCode(code){
    const message = statusMessage[code];
    console.log(code + " : " + message)
}
statusCode(404);
