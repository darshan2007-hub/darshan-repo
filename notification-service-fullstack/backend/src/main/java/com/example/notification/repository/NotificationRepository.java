package com.example.notification.repository;

import com.example.notification.model.Notification;
import com.example.notification.model.NotificationStatus;
import com.example.notification.model.NotificationType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findAllByOrderByCreatedAtDesc();
    long countByStatus(NotificationStatus status);
    List<Notification> findByStatusOrderByCreatedAtDesc(NotificationStatus status);
    List<Notification> findByTypeOrderByCreatedAtDesc(NotificationType type);
}
