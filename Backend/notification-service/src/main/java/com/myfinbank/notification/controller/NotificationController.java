package com.myfinbank.notification.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.myfinbank.notification.entity.Notification;
import com.myfinbank.notification.service.NotificationService;

@RestController
@RequestMapping("/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @PostMapping
    public Notification saveNotification(@RequestBody Notification notification) {
        return notificationService.saveNotification(notification);
    }

    @GetMapping
    public List<Notification> getAllNotifications() {
        return notificationService.getAllNotifications();
    }

    @GetMapping("/customer/{customerId}")
    public List<Notification> getNotificationsByCustomerId(
            @PathVariable Long customerId) {
        return notificationService.getNotificationsByCustomerId(customerId);
    }
}