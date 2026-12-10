/* Call once per temperature sample. The caller stores the returned state. */
int fan_step(int temperature_c, int previous_on)
{
    if (temperature_c >= 30) {
        return 1;
    }
    if (temperature_c <= 28) {
        return 0;
    }
    return previous_on != 0;
}
