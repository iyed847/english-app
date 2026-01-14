package org.example.englishspark.user.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;

@Entity
@Table(name = "english_spark_users")
public class english_spark_users {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "num_tel", unique = true)
    private String numTel;

    @Column(name = "status")
    private String status = "inscrit";

    @Column(name = "etat_abonnement")
    private String etatAbonnement = "actif";

    @Column(name = "inscription_date")
    private LocalDateTime inscriptionDate = LocalDateTime.now();

    @Column(name = "cancellation_date")
    private LocalDateTime cancellationDate;

    @Column(name = "nbre_abonnement")
    private Integer nbreAbonnement = 0;

    @Column(name = "canal_unsub")
    private String canalUnsub = "---";

    @Column(name = "pass")
    private String password;

    @Column(name = "last_abonnement")
    private LocalDateTime lastAbonnement = LocalDateTime.now();

    @Column(name = "lang")
    private String lang = "AR";

    @Column(name = "token")
    private String token;

    @Column(name = "source")
    private String source;

    @Column(name = "session_mobile")
    private Integer sessionMobile = 0;

    @Column(name = "session_pc")
    private Integer sessionPc = 0;

    @Column(name = "sent")
    private String sent = "non";

    @Column(name = "last_attempt_time")
    private OffsetDateTime lastAttemptTime;

    // Constructeurs
    public english_spark_users() {
    }

    public english_spark_users(String numTel, String password) {
        this.numTel = numTel;
        this.password = password;
    }

    // Getters and Setters - Fixed
    public Long getId() {
        return id;
    }

    public void setId(Long id) { // Changed parameter type to Long
        this.id = id;
    }

    public String getNumTel() {
        return numTel;
    }

    public void setNumTel(String numTel) {
        this.numTel = numTel;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getEtatAbonnement() {
        return etatAbonnement;
    }

    public void setEtatAbonnement(String etatAbonnement) {
        this.etatAbonnement = etatAbonnement;
    }

    public LocalDateTime getInscriptionDate() {
        return inscriptionDate;
    }

    public void setInscriptionDate(LocalDateTime inscriptionDate) {
        this.inscriptionDate = inscriptionDate;
    }

    public LocalDateTime getCancellationDate() {
        return cancellationDate;
    }

    public void setCancellationDate(LocalDateTime cancellationDate) {
        this.cancellationDate = cancellationDate;
    }

    public Integer getNbreAbonnement() {
        return nbreAbonnement;
    }

    public void setNbreAbonnement(Integer nbreAbonnement) {
        this.nbreAbonnement = nbreAbonnement;
    }

    public String getCanalUnsub() {
        return canalUnsub;
    }

    public void setCanalUnsub(String canalUnsub) {
        this.canalUnsub = canalUnsub;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public LocalDateTime getLastAbonnement() {
        return lastAbonnement;
    }

    public void setLastAbonnement(LocalDateTime lastAbonnement) {
        this.lastAbonnement = lastAbonnement;
    }

    public String getLang() {
        return lang;
    }

    public void setLang(String lang) {
        this.lang = lang;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public Integer getSessionMobile() {
        return sessionMobile;
    }

    public void setSessionMobile(Integer sessionMobile) {
        this.sessionMobile = sessionMobile;
    }

    public Integer getSessionPc() {
        return sessionPc;
    }

    public void setSessionPc(Integer sessionPc) {
        this.sessionPc = sessionPc;
    }

    public String getSent() {
        return sent;
    }

    public void setSent(String sent) {
        this.sent = sent;
    }

    public OffsetDateTime getLastAttemptTime() {
        return lastAttemptTime;
    }

    public void setLastAttemptTime(OffsetDateTime lastAttemptTime) {
        this.lastAttemptTime = lastAttemptTime;
    }
}