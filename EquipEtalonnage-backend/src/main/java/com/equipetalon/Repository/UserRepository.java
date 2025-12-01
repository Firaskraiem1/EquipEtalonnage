package com.equipetalon.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.equipetalon.Entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    @Query("SELECT u FROM User u WHERE u.id = :id")
    User findUserById(int id);

    @Transactional
    @Modifying
    @Query("UPDATE User u SET " +
            "u.utilisateur = :#{#u1.utilisateur}, " +
            "u.email = :#{#u1.email}, " +
            "u.telephone = :#{#u1.telephone}, " +
            "u.motdepasse = :#{#u1.motdepasse}, " +
            "u.image = :#{#u1.image} " + // Ajout d'un espace ici
            "WHERE u.id = :id") // Utilisation de u.id au lieu de u.Id
    void updateUserById(@Param("u1") User user, @Param("id") int id);

    @Query("SELECT u FROM User u WHERE u.email = :email")
    User findUserByEmail(String email);
}
