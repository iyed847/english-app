package org.example.englishspark.user.service;


import org.example.englishspark.user.model.english_spark_users;
import org.example.englishspark.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Créer un nouvel utilisateur
    @Transactional
    public english_spark_users createUser(String numTel, String password) {
        english_spark_users user = new english_spark_users(numTel, password);
        return userRepository.save(user);
    }

    // Trouver un utilisateur par numéro de téléphone
    public Optional<english_spark_users> getUserByNumTel(String numTel) {
        return userRepository.findByNumTel(numTel);
    }

    // Mettre à jour le token
    @Transactional
    public english_spark_users updateToken(String numTel, String token) {
        Optional<english_spark_users> userOpt = userRepository.findByNumTel(numTel);
        if (userOpt.isPresent()) {
            english_spark_users user = userOpt.get();
            user.setToken(token);
            return userRepository.save(user);
        }
        return null;
    }

    // Mettre à jour les sessions
    @Transactional
    public english_spark_users updateSession(String numTel, boolean isMobile) {
        Optional<english_spark_users> userOpt = userRepository.findByNumTel(numTel);
        if (userOpt.isPresent()) {
            english_spark_users user = userOpt.get();
            if (isMobile) {
                user.setSessionMobile(user.getSessionMobile() + 1);
            } else {
                user.setSessionPc(user.getSessionPc() + 1);
            }
            return userRepository.save(user);
        }
        return null;
    }

    // Changer l'état d'abonnement
    @Transactional
    public english_spark_users changeSubscriptionStatus(String numTel, String newStatus) {
        Optional<english_spark_users> userOpt = userRepository.findByNumTel(numTel);
        if (userOpt.isPresent()) {
            english_spark_users user = userOpt.get();
            user.setEtatAbonnement(newStatus);
            user.setLastAbonnement(LocalDateTime.now());
            return userRepository.save(user);
        }
        return null;
    }

    // Obtenir tous les utilisateurs actifs
    public List<english_spark_users> getActiveUsers() {
        return userRepository.findByEtatAbonnement("actif");
    }

    // Vérifier si l'utilisateur existe
    public boolean userExists(String numTel) {
        return userRepository.existsByNumTel(numTel);
    }
}