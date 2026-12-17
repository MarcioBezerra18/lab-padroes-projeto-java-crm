package one.digitalinnovation.gof.crm;

import java.util.List;
import java.util.Optional;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

@Repository
public class ClientRepository {
    private static final String COLUMNS =
            "id, name, email, phone, zip_code, city, company, title, owner, status";
    private final JdbcTemplate jdbc;

    public ClientRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<Client> findAll() {
        return jdbc.query("SELECT " + COLUMNS + " FROM clients ORDER BY id DESC", ClientRepository::map);
    }

    public Optional<Client> findById(long id) {
        return jdbc.query("SELECT " + COLUMNS + " FROM clients WHERE id = ?",
                        ClientRepository::map, id)
                .stream().findFirst();
    }

    public Client create(ClientRequest request) {
        KeyHolder key = new GeneratedKeyHolder();
        jdbc.update(connection -> {
            var statement = connection.prepareStatement("""
                    INSERT INTO clients (name, email, phone, zip_code, city, company, title, owner, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, new String[]{"id"});
            bind(statement, request);
            return statement;
        }, key);
        return findById(key.getKey().longValue()).orElseThrow();
    }

    public Optional<Client> update(long id, ClientRequest request) {
        int updated = jdbc.update("""
                UPDATE clients
                SET name = ?, email = ?, phone = ?, zip_code = ?, city = ?, company = ?, title = ?, owner = ?, status = ?
                WHERE id = ?
                """, request.name().trim(), request.email(), request.phone(), request.zipCode(), request.city(),
                request.company(), request.title(), request.owner(), request.status().trim(), id);
        return updated == 0 ? Optional.empty() : findById(id);
    }

    public boolean delete(long id) {
        return jdbc.update("DELETE FROM clients WHERE id = ?", id) > 0;
    }

    private static void bind(java.sql.PreparedStatement statement, ClientRequest request)
            throws java.sql.SQLException {
        statement.setString(1, request.name().trim());
        statement.setString(2, request.email());
        statement.setString(3, request.phone());
        statement.setString(4, request.zipCode());
        statement.setString(5, request.city());
        statement.setString(6, request.company());
        statement.setString(7, request.title());
        statement.setString(8, request.owner());
        statement.setString(9, request.status().trim());
    }

    private static Client map(java.sql.ResultSet result, int row) throws java.sql.SQLException {
        return new Client(result.getLong("id"), result.getString("name"), result.getString("email"),
                result.getString("phone"), result.getString("zip_code"), result.getString("city"),
                result.getString("company"), result.getString("title"), result.getString("owner"),
                result.getString("status"));
    }
}
