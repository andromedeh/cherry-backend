import { Inject, Injectable } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { EMAIL_SERVICE, SEND_PASSWORD_RESET } from 'src/consts'

@Injectable()
export class MailService {
  constructor(@Inject(EMAIL_SERVICE) private cliente: ClientProxy) {}

  async sendPasswordRequest(email: string, name: string, token: string) {
    const url = `http://localhost:3000/auth/reset-password?token=${encodeURIComponent(token)}`
    this.cliente.emit(SEND_PASSWORD_RESET, { email, name, url })
  }
}
