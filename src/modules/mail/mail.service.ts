import { Inject, Injectable } from '@nestjs/common'
import { ClientProxy } from '@nestjs/microservices'
import { EMAIL_SERVICE, SEND_ACCOUNT_ACTIVATION, SEND_PASSWORD_RESET } from 'src/consts'

@Injectable()
export class MailService {
  constructor(@Inject(EMAIL_SERVICE) private cliente: ClientProxy) {}

  private buildFrontendUrl(path: string, token: string): string {
    const baseUrl = (process.env.FRONTEND_URL || 'http://localhost:9001').replace(/\/$/, '')
    return `${baseUrl}/#${path}?token=${encodeURIComponent(token)}`
  }

  async sendPasswordRequest(email: string, name: string, token: string) {
    const url = this.buildFrontendUrl('/auth/redefinicao-de-senha', token)
    this.cliente.emit(SEND_PASSWORD_RESET, { email, name, url })
  }

  async sendAccountActivation(email: string, name: string, token: string) {
    const url = this.buildFrontendUrl('/auth/confirmar-email', token)
    this.cliente.emit(SEND_ACCOUNT_ACTIVATION, { email, name, url })
  }
}
