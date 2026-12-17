package one.digitalinnovation.gof.crm;

import java.util.Locale;
import org.springframework.stereotype.Component;

@Component("city")
public class CitySearchStrategy implements ClientSearchStrategy {
    @Override
    public boolean matches(Client client, String query) {
        return client.city() != null
                && client.city().toLowerCase(Locale.ROOT).contains(query.toLowerCase(Locale.ROOT));
    }
}
