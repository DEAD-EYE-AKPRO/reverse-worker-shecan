export default {
  async fetch(request) {

    const url = new URL(request.url)

    const target = "http://stream.automechservice.com"

    const newUrl = target + url.pathname + url.search

    const newRequest = new Request(newUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: "follow"
    })

    return fetch(newRequest)

  }
}
