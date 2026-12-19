export class WaktuService {
  ubah(menit: number): number { return 0 } // TODO
}
export class WaktuController {
  service: WaktuService
  constructor(service: WaktuService) { this.service = service }
  baca(menit: number) { return { detik: 0 } } // TODO gunakan service
}
