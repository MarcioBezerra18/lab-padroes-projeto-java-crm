package one.digitalinnovation.gof.crm;

import java.util.Locale;
import org.springframework.stereotype.Component;

@Component("name")
public class NameSearchStrategy implements ClientSearchStrategy {
    @Override
    public boolean matches(Client client, String query) {
        return contains(client.name(), query);
    }

    private boolean contains(String value, String query) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(query.toLowerCase(Locale.ROOT));
    }
}
