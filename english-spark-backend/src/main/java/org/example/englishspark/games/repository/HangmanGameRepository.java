package org.example.englishspark.games.repository;

import org.example.englishspark.games.model.HangmanGame;
import org.example.englishspark.user.model.english_spark_users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface HangmanGameRepository extends JpaRepository<HangmanGame, String> {

    @Query("SELECT DISTINCT g FROM HangmanGame g JOIN FETCH g.user u LEFT JOIN FETCH g.currentWord w LEFT JOIN FETCH g.guessedLetters gl WHERE g.user = :user")
    List<HangmanGame> findByUserWithDetails(@Param("user") english_spark_users user);
    
    List<HangmanGame> findByUser(english_spark_users user);

    Optional<HangmanGame> findFirstByUserAndGameStatusNotOrderByCreatedAtDesc(
            english_spark_users user, HangmanGame.GameStatus gameStatus);

    Optional<HangmanGame> findByIdAndUser(String id, english_spark_users user);

    List<HangmanGame> findByUserAndGameStatus(english_spark_users user, HangmanGame.GameStatus gameStatus);

}