class OrdinaryTransformer {
 Object build() {
  return new InvokerTransformer("toString", new Class[0], new Object[0]);
 }
}
