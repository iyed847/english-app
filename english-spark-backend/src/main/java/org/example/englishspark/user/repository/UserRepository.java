package org.example.englishspark.user.repository;

import org.example.englishspark.user.model.english_spark_users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<english_spark_users, Long> {


    Optional<english_spark_users> findByNumTel(String numTel);
    Optional<english_spark_users> findByToken(String token);
    boolean existsByNumTel(String numTel);


    List<english_spark_users> findByEtatAbonnement(String etatAbonnement);


    List<english_spark_users> findByStatus(String status);
    List<english_spark_users> findBySent(String sent);
}