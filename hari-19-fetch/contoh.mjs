for (const status of [200,404]) {
  const respon = new Response('[]', {status})
  console.log(respon.ok, respon.status, await respon.json())
}
