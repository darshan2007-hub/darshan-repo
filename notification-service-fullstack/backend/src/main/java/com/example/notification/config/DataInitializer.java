package com.example.notification.config;

import com.example.notification.model.*;
import com.example.notification.repository.NotificationRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedNotifications(NotificationRepository repository) {
        return args -> {
            if (repository.count() > 0) return;

            add(repository, "Welcome to Notify", "Your notification workspace is ready. Create, track and manage updates here.", NotificationType.SUCCESS, NotificationStatus.UNREAD, "darshan@example.com", 2);
            add(repository, "System maintenance", "Scheduled maintenance will take place this weekend. Save your work before the window.", NotificationType.WARNING, NotificationStatus.UNREAD, "darshan@example.com", 5);
            add(repository, "New project update", "The project workspace has been updated with the latest tasks.", NotificationType.INFO, NotificationStatus.READ, "team@example.com", 25);
            add(repository, "Assignment reminder", "Remember to submit your assignment before the deadline.", NotificationType.REMINDER, NotificationStatus.UNREAD, "darshan@example.com", 50);
            add(repository, "Build failed", "The latest development build failed. Review the build logs for details.", NotificationType.ERROR, NotificationStatus.ARCHIVED, "dev-team@example.com", 120);
        };
    }

    private void add(NotificationRepository repo, String title, String message, NotificationType type,
                     NotificationStatus status, String recipient, int minutesAgo) {
        Notification n = new Notification();
        n.setTitle(title);
        n.setMessage(message);
        n.setType(type);
        n.setStatus(status);
        n.setRecipient(recipient);
        n.setCreatedAt(LocalDateTime.now().minusMinutes(minutesAgo));
        repo.save(n);
    }
}
