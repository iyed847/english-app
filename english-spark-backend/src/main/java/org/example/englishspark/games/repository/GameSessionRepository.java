package org.example.englishspark.games.repository;

import org.example.englishspark.games.model.GameSession;
import org.example.englishspark.user.model.english_spark_users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GameSessionRepository extends JpaRepository<GameSession, Long> {

    List<GameSession> findByUser(english_spark_users user);

    Optional<GameSession> findByUserAndGameTypeAndSessionEndIsNull(
            english_spark_users user, String gameType);

    List<GameSession> findByUserAndGameType(english_spark_users user, String gameType);
}