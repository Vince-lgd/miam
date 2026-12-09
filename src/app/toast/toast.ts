import { Component, inject } from '@angular/core';
import { Notification, Notifications } from '../notifications';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  protected readonly notifications = inject(Notifications);

  executer(action: NonNullable<Notification['action']>) {
    action.executer();
    this.notifications.fermer();
  }
}
