package com.myfinbank.notification.service;

import java.util.List;
import com.myfinbank.notification.entity.Notification;

public interface NotificationService {

    Notification saveNotification(Notification notification);

    List<Notification> getAllNotifications();

    List<Notification> getNotificationsByCustomerId(Long customerId);
}