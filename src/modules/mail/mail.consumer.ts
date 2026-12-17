import { Controller } from '@nestjs/common'
import { EventPattern, Payload } from '@nestjs/microservices'
import { MailerService } from '@nestjs-modules/mailer'
import { SEND_ACCOUNT_ACTIVATION, SEND_PASSWORD_RESET } from 'src/consts'

@Controller()
export class MailConsumer {
  constructor(private mailer: MailerService) {}

  @EventPattern(SEND_PASSWORD_RESET)
  async handlePasswordReset(@Payload() data: { email: string; name: string; url: string }) {
    await this.mailer.sendMail({
      to: data.email,
      subject: 'Redefinição de senha',
      template: 'forgot-password.hbs',
      context: { url: data.url, name: data.name },
    })
  }

  @EventPattern(SEND_ACCOUNT_ACTIVATION)
  async handleAccountActivation(@Payload() data: { email: string; name: string; url: string }) {
    await this.mailer.sendMail({
      to: data.email,
      subject: 'Confirmação de cadastro — Cherry Library',
      template: 'active-email.hbs',
      context: { url: data.url, name: data.name },
    })
  }
}
