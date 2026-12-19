class HargaService {
  total(jumlah: number) { return jumlah * 5000 }
}
class KatalogController {
  service: HargaService
  constructor(service: HargaService) { this.service = service }
  baca(jumlah: number) { return { harga: this.service.total(jumlah) } }
}
console.log(new KatalogController(new HargaService()).baca(2))
