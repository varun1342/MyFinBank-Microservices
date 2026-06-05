package com.myfinbank.notification.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.myfinbank.notification.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

}