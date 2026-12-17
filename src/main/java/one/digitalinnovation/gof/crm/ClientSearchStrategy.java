package one.digitalinnovation.gof.crm;

public interface ClientSearchStrategy {
    boolean matches(Client client, String query);
}
